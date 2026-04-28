import { ExecutionContext, Injectable } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class GoogleAuthGuard extends AuthGuard("google") {
  constructor() {
    super({
      accessType: "offline",
      prompt: "select_account",
    });
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const platform = request.query.platform || "web";

    // Guardar la plataforma en una cookie para el redireccionamiento posterior
    const response = context.switchToHttp().getResponse();
    response.cookie("auth_platform", platform, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: "none",
      maxAge: 1000 * 60 * 15, // 15 min
    });

    return (await super.canActivate(context)) as boolean;
  }
}
