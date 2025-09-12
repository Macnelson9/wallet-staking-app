"use client";

import { gql, request } from "graphql-request";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";
import { gsap } from "gsap";
import { useEffect, useState } from "react";

const query = gql`
  {
    stakingSuccessfuls(first: 5) {
      id
      staker
      amount
      staketime
    }
    unstakedSuccessfuls(first: 5) {
      id
      staker
      stakedAmount
      blockNumber
    }
  }
`;
const url =
  "https://api.studio.thegraph.com/query/120551/test-staking/version/latest";
const headers = { Authorization: "Bearer 5853ee9f72204cc9cad1ee79e48ae429" };

export default function GraphRenderer() {
  // the data is already pre-fetched on the server and immediately available here,
  // without an additional network call
  const { data, isLoading } = useQuery({
    queryKey: ["data"],
    async queryFn() {
      return await request(url, query, {}, headers);
    },
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    gsap.fromTo(".event-card", {
      opacity: 0,
      y: 20,
    }, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
    });
    gsap.fromTo(".table-row", {
      opacity: 0,
      x: -10,
    }, {
      opacity: 1,
      x: 0,
      duration: 0.4,
      stagger: 0.05,
      delay: 0.3,
    });
  }, [data]);

  if (isLoading) {
    return <div className="text-center p-4 loading">Loading...</div>;
  }

  return (
    <div className="w-full space-y-8">
      <Card className="event-card border-border shadow-lg hover:shadow-xl transition-all duration-300 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Staking Successfuls</CardTitle>
        </CardHeader>
        <CardContent>
          {isMobile ? (
            <div className="space-y-4">
              {(data as any)?.stakingSuccessfuls &&
              (data as any).stakingSuccessfuls.length > 0 ? (
                (data as any).stakingSuccessfuls.map(
                  (item: any, index: number) => (
                    <Card
                      key={item.id}
                      className="event-card border-border shadow-sm bg-card/50 backdrop-blur-sm"
                    >
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <strong>#:</strong> <span>{index + 1}</span>
                          </div>
                          <div className="flex flex-col space-y-1">
                            <strong>ID:</strong>
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="truncate flex-1 text-sm">
                                {item.id}
                              </span>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  navigator.clipboard.writeText(item.id)
                                }
                              >
                                <Copy className="h-4 w-4 flex-shrink-0" />
                              </Button>
                            </div>
                          </div>
                          <div className="flex flex-col space-y-1">
                            <strong>Staker:</strong>
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="truncate flex-1 text-sm">
                                {item.staker}
                              </span>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  navigator.clipboard.writeText(item.staker)
                                }
                              >
                                <Copy className="h-4 w-4 flex-shrink-0" />
                              </Button>
                            </div>
                          </div>
                          <div className="flex justify-between">
                            <strong>Amount:</strong> <span>{item.amount}</span>
                          </div>
                          <div className="flex justify-between">
                            <strong>Stake Time:</strong>{" "}
                            <span>{item.staketime}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                )
              ) : (
                <Card className="event-card border-border shadow-sm bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-4 text-center">No data</CardContent>
                </Card>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>#</TableHead>
                  <TableHead>ID</TableHead>
                  <TableHead>Staker</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Stake Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(data as any)?.stakingSuccessfuls &&
                (data as any).stakingSuccessfuls.length > 0 ? (
                  (data as any).stakingSuccessfuls.map(
                    (item: any, index: number) => (
                      <TableRow key={item.id} className="table-row">
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="truncate max-w-[200px]">
                              {item.id}
                            </span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() =>
                                navigator.clipboard.writeText(item.id)
                              }
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="truncate max-w-[200px]">
                              {item.staker}
                            </span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() =>
                                navigator.clipboard.writeText(item.staker)
                              }
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell>{item.amount}</TableCell>
                        <TableCell>{item.staketime}</TableCell>
                      </TableRow>
                    )
                  )
                ) : (
                  <TableRow className="table-row">
                    <TableCell colSpan={5}>No data</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
      <Card className="event-card border-border shadow-lg hover:shadow-xl transition-all duration-300 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Unstaked Successfuls</CardTitle>
        </CardHeader>
        <CardContent>
          {isMobile ? (
            <div className="space-y-4">
              {(data as any)?.unstakedSuccessfuls &&
              (data as any).unstakedSuccessfuls.length > 0 ? (
                (data as any).unstakedSuccessfuls.map(
                  (item: any, index: number) => (
                    <Card
                      key={item.id}
                      className="event-card border-border shadow-sm bg-card/50 backdrop-blur-sm"
                    >
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <strong>#:</strong> <span>{index + 1}</span>
                          </div>
                          <div className="flex flex-col space-y-1">
                            <strong>ID:</strong>
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="truncate flex-1 text-sm">
                                {item.id}
                              </span>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  navigator.clipboard.writeText(item.id)
                                }
                              >
                                <Copy className="h-4 w-4 flex-shrink-0" />
                              </Button>
                            </div>
                          </div>
                          <div className="flex flex-col space-y-1">
                            <strong>Staker:</strong>
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="truncate flex-1 text-sm">
                                {item.staker}
                              </span>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  navigator.clipboard.writeText(item.staker)
                                }
                              >
                                <Copy className="h-4 w-4 flex-shrink-0" />
                              </Button>
                            </div>
                          </div>
                          <div className="flex justify-between">
                            <strong>Staked Amount:</strong>{" "}
                            <span>{item.stakedAmount}</span>
                          </div>
                          <div className="flex justify-between">
                            <strong>Block Number:</strong>{" "}
                            <span>{item.blockNumber}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                )
              ) : (
                <Card className="event-card border-border shadow-sm bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-4 text-center">No data</CardContent>
                </Card>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>#</TableHead>
                  <TableHead>ID</TableHead>
                  <TableHead>Staker</TableHead>
                  <TableHead>Staked Amount</TableHead>
                  <TableHead>Block Number</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(data as any)?.unstakedSuccessfuls &&
                (data as any).unstakedSuccessfuls.length > 0 ? (
                  (data as any).unstakedSuccessfuls.map(
                    (item: any, index: number) => (
                      <TableRow key={item.id} className="table-row">
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="truncate max-w-[200px]">
                              {item.id}
                            </span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() =>
                                navigator.clipboard.writeText(item.id)
                              }
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="truncate max-w-[200px]">
                              {item.staker}
                            </span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() =>
                                navigator.clipboard.writeText(item.staker)
                              }
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell>{item.stakedAmount}</TableCell>
                        <TableCell>{item.blockNumber}</TableCell>
                      </TableRow>
                    )
                  )
                ) : (
                  <TableRow className="table-row">
                    <TableCell colSpan={5}>No data</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
