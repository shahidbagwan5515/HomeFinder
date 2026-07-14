import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

import {
  Avatar,
  Box,
  Card,
  Typography,
  IconButton,
  TextField,
  InputAdornment,
} from "@mui/material";

import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import SendIcon from "@mui/icons-material/Send";

function ChatAgent() {
  const location = useLocation();

  const agent = location.state?.agent;

  if (!agent) {
    return (
      <Box p={4}>
        <Typography variant="h5">Agent data not found</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "#eef2f7",

        display: "flex",
        justifyContent: "center",
        alignItems: "center",

        p: {
          xs: 0,
          sm: 2,
          md: 3,
        },
      }}
    >
      <Card
        sx={{
          width: {
            xs: "100%",
            sm: "95%",
            md: 900,
            lg: 1100,
          },

          height: {
            xs: "100dvh",
            sm: "90dvh",
            md: "85dvh",
          },

          display: "flex",
          flexDirection: "column",

          borderRadius: {
            xs: 0,
            sm: 4,
          },

          overflow: "hidden",

          boxShadow: {
            xs: "none",
            sm: "0 10px 35px rgba(0,0,0,0.12)",
          },
        }}
      >
        {/* Header */}
        <Box
          sx={{
            p: {
              xs: 1.2,
              sm: 2,
            },

            bgcolor: "#1976d2",
            color: "white",

            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: {
                xs: 1,
                sm: 1.5,
              },
            }}
          >
            <Box position="relative">
              <Avatar
                src={agent.image}
                sx={{
                  width: {
                    xs: 38,
                    sm: 50,
                  },
                  height: {
                    xs: 38,
                    sm: 50,
                  },

                  border: "2px solid white",
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  right: 0,
                  bottom: 0,

                  width: 10,
                  height: 10,

                  bgcolor: "#4caf50",
                  borderRadius: "50%",
                  border: "2px solid white",
                }}
              />
            </Box>

            <Box>
              <Typography
                fontWeight={700}
                sx={{
                  fontSize: {
                    xs: 13,
                    sm: 16,
                  },
                }}
              >
                {agent.name}
              </Typography>

              <Typography
                sx={{
                  fontSize: {
                    xs: 11,
                    sm: 13,
                  },
                  opacity: 0.9,
                }}
              >
                {agent.role} • Online
              </Typography>
            </Box>
          </Box>

          <IconButton
            component={Link}
            to="/Agent"
            sx={{
              color: "white",
            }}
          >
            <ExitToAppIcon />
          </IconButton>
        </Box>

        {/* Chat Messages */}

        <Box
          sx={{
            flex: 1,

            overflowY: "auto",

            bgcolor: "#f8fafc",

            p: {
              xs: 1.5,
              sm: 3,
            },
          }}
        >
          <Box
            sx={{
              bgcolor: "white",

              p: {
                xs: 1.2,
                sm: 2,
              },

              borderRadius: 3,

              width: "fit-content",

              maxWidth: {
                xs: "90%",
                sm: "75%",
              },

              boxShadow: "0 3px 10px rgba(0,0,0,.08)",
            }}
          >
            <Typography
              sx={{
                fontSize: {
                  xs: 12,
                  sm: 14,
                },
              }}
            >
              Hello 👋 How can I help you today?
            </Typography>
          </Box>
        </Box>

        {/* Input */}

        <Box
          sx={{
            p: {
              xs: 1,
              sm: 2,
            },

            bgcolor: "white",

            borderTop: "1px solid #ddd",
          }}
        >
          <TextField
            fullWidth
            placeholder="Type your message..."
            size="small"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 5,

                fontSize: {
                  xs: 13,
                  sm: 14,
                },
              },
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    sx={{
                      bgcolor: "#1976d2",

                      color: "white",

                      width: {
                        xs: 32,
                        sm: 40,
                      },

                      height: {
                        xs: 32,
                        sm: 40,
                      },

                      "&:hover": {
                        bgcolor: "#115293",
                      },
                    }}
                  >
                    <SendIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Card>
    </Box>
  );
}

export default ChatAgent;
