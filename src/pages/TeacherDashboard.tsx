import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { offlineClasses } from '@/lib/sampleData';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Users, BookOpen, CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

const TeacherDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <Navigation />

      <main className="p-6 md:p-10 max-w-7xl mx-auto mt-20">
        {/* Welcome Banner */}
        <div className="mb-10 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-bold">Welcome back, Teacher! 👩‍🏫</h1>
          <p className="text-indigo-100 mt-1">Here’s your teaching overview and upcoming offline classes.</p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card className="shadow-md hover:shadow-lg transition">
            <CardContent className="flex items-center gap-4 p-6">
              <BookOpen className="w-10 h-10 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Assigned Subjects</p>
                <p className="text-2xl font-bold">2</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-md hover:shadow-lg transition">
            <CardContent className="flex items-center gap-4 p-6">
              <Users className="w-10 h-10 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">45</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-md hover:shadow-lg transition">
            <CardContent className="flex items-center gap-4 p-6">
              <CalendarPlus className="w-10 h-10 text-purple-600" />
              <div>
                <p className="text-sm text-muted-foreground">Upcoming Classes</p>
                <p className="text-2xl font-bold">{offlineClasses.length}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile + Classes Section */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Profile Card */}
          <Card className="shadow-md hover:shadow-lg transition">
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center text-center">
              <Avatar className="w-20 h-20 mb-3 ring-2 ring-purple-500">
                <AvatarFallback>TN</AvatarFallback>
              </Avatar>
              <h2 className="text-lg font-semibold">Teacher Name</h2>
              <p className="text-muted-foreground">Assigned 2 subjects</p>
            </CardContent>
          </Card>

          {/* Offline Classes */}
          <Card className="md:col-span-2 shadow-md hover:shadow-lg transition">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Offline Classes</CardTitle>
              <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                + Add New Class
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-100">
                    <TableHead className="font-semibold">Date</TableHead>
                    <TableHead className="font-semibold">Time</TableHead>
                    <TableHead className="font-semibold">Subject</TableHead>
                    <TableHead className="font-semibold">Location</TableHead>
                    <TableHead className="font-semibold">Seats</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {offlineClasses.map((c) => (
                    <TableRow key={c.id} className="hover:bg-slate-50 transition">
                      <TableCell>{c.date}</TableCell>
                      <TableCell>{c.time}</TableCell>
                      <TableCell className="font-medium">{c.subject}</TableCell>
                      <TableCell>{c.location}</TableCell>
                      <TableCell>{c.seats}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TeacherDashboard;
