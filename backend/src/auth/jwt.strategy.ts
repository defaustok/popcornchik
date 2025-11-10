import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';

const queryExtractor = (req: any) => {
  if (req && req.query && typeof req.query.token === 'string') {
    return req.query.token as string;
  }
  return null;
};

const cookieExtractor = (req: any) => {
  if (req && req.cookies && typeof req.cookies.token === 'string') {
    return req.cookies.token as string;
  }
  return null;
};

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        ExtractJwt.fromAuthHeaderAsBearerToken(),
        queryExtractor,
        cookieExtractor,
      ]),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'popcornchik_secret_change_me',
    });
  }

  async validate(payload: any) {
    return { userId: payload.sub, role: payload.role || 'admin' };
  }
}
