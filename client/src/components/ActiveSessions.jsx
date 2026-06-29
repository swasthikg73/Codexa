import {
  ArrowRightIcon,
  Code2Icon,
  CrownIcon,
  SparklesIcon,
  UsersIcon,
  ZapIcon,
  LoaderIcon,
  UserIcon,
} from "lucide-react";

import { getDifficultyBadgeClass } from "../lib/utils.js";
import { Link } from "react-router";

const ActiveSessions = ({ sessions, isLoading, isUserInSession }) => {
  return (
    <div className="lg:col-span-2 card bg-base-100 border-2 border-primary/20 hover:bg-primary/10 h-full">
      <div className="card-body">
        {/* HEADERS SECTION */}
        <div className="flex items-center justify-between mb-6">
          {/* TITLE AND ICON */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl">
              <ZapIcon className="size-5" />
            </div>

            <h2 className="text-2xl font-black">Live Session</h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="size-2 bg-success rounded-full" />
            <span className="text-sm font-medium text-success">
              {sessions.length} Active
            </span>
          </div>
        </div>

        {/* SESSIONS LIST */}
        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <LoaderIcon className="size-10 animate-spin text-green-500" />
            </div>
          ) : sessions.length > 0 ? (
            sessions.map((session) => (
              <div
                key={session._id}
                className="card bg-base-200 border-2 border-full border-base-300
              hover:border-primary/50">
                <div className="flex items-center justify-between gap-4 p-5">
                  {/* LEFT SIDE */}
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className="relative size-14 rounded-xl bg-gradient-to-br
                    from-green-500 to-emerald-500 flex items-center justify-center">
                      <Code2Icon className="size-7 text-white" />
                      <div
                        className="absolute -top-1 -right-1 size-4 bg-success rounded-full
                      border-2 border-base-100"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-lg truncate">
                          {session.problem}
                        </h3>
                        <span
                          className={`badge badge-sm text-sm text-black ${getDifficultyBadgeClass(session.difficulty)}`}>
                          {session.difficulty.slice(0, 1).toUpperCase() +
                            session.difficulty.slice(1)}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 opacity-80 text-sm">
                        <div className="flex items-center gap-1.5">
                          <CrownIcon className="size-4" />
                          <span className="font-medium">
                            {session.host?.username}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <UserIcon className="size-4" />
                          <span className="text-xs">
                            {session.participant ? "2/2" : "1/2"}
                          </span>
                        </div>

                        {session.participant ? (
                          <span className="badge badge-sm bg-red-400/10 px-2 py-1 text-xs font-medium text-red-400 inset-ring inset-ring-red-400/20">
                            FULL
                          </span>
                        ) : (
                          <span className="badge badge-sm bg-green-400/10 px-2 py-1 text-xs font-medium text-green-400 inset-ring inset-ring-green-500/20">
                            OPEN
                          </span>
                        )}
                      </div>
                    </div>
                    {session.participant && !isUserInSession(session) ? (
                      <button className="btn btn-sm btn-disabled">Full</button>
                    ) : (
                      <Link
                        to={`/session/${session._id}`}
                        className="btn btn-sm gap-1 bg-green-400 text-black rounded-full">
                        {isUserInSession(session) ? "Rejoin" : "Join"}
                        <ArrowRightIcon className="size-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16">
              <div
                className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-green
              to-emerald rounded-3xl flex items-center justify-center">
                <SparklesIcon className="w-10 h-10 text-primary/50" />
              </div>

              <p className="text-lg font-semibold text-center opacity-70 mb-1">
                No active sessions
              </p>
              <p className="text-sm opacity-50 text-center">
                Be the first to create one!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ActiveSessions;
