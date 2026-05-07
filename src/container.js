const path = require("path");

const db = require("./config/db");
const password = require("./utils/password");
const token = require("./utils/jwt");
const { createUploadUtils } = require("./utils/upload");

const { createAuthMiddleware } = require("./middlewares/auth");
const { errorMiddleware } = require("./middlewares/error");

const { createAdminModel } = require("./models/adminModel");
const { createUserModel } = require("./models/userModel");
const { createRankingModel } = require("./models/rankingModel");
const { createCompetitionModel } = require("./models/competitionModel");
const { createEnrollmentModel } = require("./models/enrollmentModel");
const { createFightModel } = require("./models/fightModel");

const { createAuthService } = require("./services/authService");
const { createProfileService } = require("./services/profileService");
const { createRankingService } = require("./services/rankingService");
const { createCompetitionService } = require("./services/competitionService");
const { createFightService } = require("./services/fightService");

const { createAuthController } = require("./controllers/authController");
const { createProfileController } = require("./controllers/profileController");
const { createRankingController } = require("./controllers/rankingController");
const { createCompetitionController } = require("./controllers/competitionController");
const { createFightController } = require("./controllers/fightController");

const { createAuthRoutes } = require("./routes/authRoutes");
const { createProfileRoutes } = require("./routes/profileRoutes");
const { createRankingRoutes } = require("./routes/rankingRoutes");
const { createCompetitionRoutes } = require("./routes/competitionRoutes");
const { createFightRoutes } = require("./routes/fightRoutes");

function createContainer() {
  const port = process.env.PORT || 3000;
  const baseUrl = process.env.APP_BASE_URL || `http://localhost:${port}`;
  const rootDir = path.join(__dirname, "..");
  const upload = createUploadUtils({ rootDir, baseUrl });

  const adminModel = createAdminModel({ db });
  const userModel = createUserModel({ db });
  const rankingModel = createRankingModel({ db });
  const competitionModel = createCompetitionModel({ db });
  const enrollmentModel = createEnrollmentModel({ db });
  const fightModel = createFightModel({ db });

  const authService = createAuthService({
    userModel,
    adminModel,
    rankingModel,
    password,
    token,
    upload
  });
  const profileService = createProfileService({ userModel, adminModel, password, upload });
  const rankingService = createRankingService({ rankingModel });
  const competitionService = createCompetitionService({ competitionModel, enrollmentModel });
  const fightService = createFightService({ fightModel });

  const authController = createAuthController({ authService });
  const profileController = createProfileController({ profileService });
  const rankingController = createRankingController({ rankingService });
  const competitionController = createCompetitionController({ competitionService });
  const fightController = createFightController({ fightService });

  const auth = createAuthMiddleware({ token });

  return {
    db,
    upload,
    errorMiddleware,
    routes: [
      createAuthRoutes({ authController }),
      createProfileRoutes({ profileController, auth }),
      createRankingRoutes({ rankingController }),
      createCompetitionRoutes({ competitionController, auth }),
      createFightRoutes({ fightController, auth, upload })
    ]
  };
}

module.exports = {
  createContainer
};
