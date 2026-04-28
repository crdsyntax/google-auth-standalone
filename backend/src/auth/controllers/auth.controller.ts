import { Controller, Get, UseGuards, Req, Res } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { GoogleAuthGuard } from "../guards/google-auth.guard";

@Controller("auth")
export class AuthController {
  constructor(private readonly configService: ConfigService) {}

  @Get("google")
  @UseGuards(GoogleAuthGuard)
  async googleAuth() {
    // Inicia el flujo de Passport-Google
  }

  @Get("google/callback")
  @UseGuards(GoogleAuthGuard)
  async googleAuthRedirect(@Req() req: any, @Res() res: any) {
    // req.user contiene el perfil validado por la estrategia
    const user = req.user;
    
    // Aquí generarías tu JWT. Ejemplo:
    const accessToken = "TOKEN_GENERADO_POR_TU_JWT_SERVICE";

    const platform = req.cookies?.["auth_platform"] || "web";
    let redirectUrl = "";

    if (platform === "mobile") {
      redirectUrl = this.configService.get("MOBILE_OAUTH_CALLBACK_URL") || "picer-app://auth/callback";
    } else {
      redirectUrl = this.configService.get("WEB_OAUTH_CALLBACK_URL") || "http://localhost:5173/auth/callback";
    }

    const finalUrl = new URL(redirectUrl);
    finalUrl.searchParams.set("access_token", accessToken);

    return res.redirect(finalUrl.toString());
  }
}
