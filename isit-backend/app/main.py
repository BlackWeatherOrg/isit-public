from os import cpu_count

import uvicorn

from config.logs import LOGGING

from config.settings import settings

from datetime import datetime, timezone



def main():
    uvicorn.run(
        'initializer:create_app',
        factory=True,
        access_log=True,
        log_config=LOGGING,
        reload=settings.app.AUTO_RELOAD,
        workers=cpu_count(),
        host=settings.app.HOST,
        port=settings.app.PORT,
    )


if __name__ == '__main__':
    main()
