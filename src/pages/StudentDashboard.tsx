import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { offlineClasses } from '@/lib/sampleData';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { GraduationCap, BookOpen, Calendar } from "lucide-react";

const StudentDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <Navigation />

      {/* Add top margin so content sits below fixed navbar */}
      <main className="p-6 md:p-10 max-w-7xl mx-auto mt-20">
        
        {/* Welcome Banner */}
        <div className="mb-10 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-bold">Welcome back, Student! 👋</h1>
          <p className="text-blue-100 mt-1">Here’s an overview of your learning journey.</p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card className="shadow-md hover:shadow-lg transition">
            <CardContent className="flex items-center gap-4 p-6">
              <GraduationCap className="w-10 h-10 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Enrolled Courses</p>
                <p className="text-2xl font-bold">3</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-md hover:shadow-lg transition">
            <CardContent className="flex items-center gap-4 p-6">
              <BookOpen className="w-10 h-10 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Completed Courses</p>
                <p className="text-2xl font-bold">1</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-md hover:shadow-lg transition">
            <CardContent className="flex items-center gap-4 p-6">
              <Calendar className="w-10 h-10 text-purple-600" />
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
              <Avatar className="w-20 h-20 mb-3 ring-2 ring-blue-500">
                <AvatarFallback>SN</AvatarFallback>
              </Avatar>
              <h2 className="text-lg font-semibold">Student Name</h2>
              <p className="text-muted-foreground">Enrolled in 3 courses</p>
            </CardContent>
          </Card>

          {/* Offline Classes */}
          <Card className="md:col-span-2 shadow-md hover:shadow-lg transition">
            <CardHeader>
              <CardTitle>Offline Classes</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-100">
                    <TableHead className="font-semibold">Date</TableHead>
                    <TableHead className="font-semibold">Time</TableHead>
                    <TableHead className="font-semibold">Subject</TableHead>
                    <TableHead className="font-semibold">Teacher</TableHead>
                    <TableHead className="font-semibold">Location</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {offlineClasses.map((c) => (
                    <TableRow key={c.id} className="hover:bg-slate-50 transition">
                      <TableCell>{c.date}</TableCell>
                      <TableCell>{c.time}</TableCell>
                      <TableCell className="font-medium">{c.subject}</TableCell>
                      <TableCell>{c.teacher}</TableCell>
                      <TableCell>{c.location}</TableCell>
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

export default StudentDashboard;
