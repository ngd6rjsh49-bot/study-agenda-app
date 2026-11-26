import React, { useState } from 'react';
import { Course } from '../types';
import { TableProperties, Calculator, Award, Info, HelpCircle } from 'lucide-react';

interface EvaluationMatrixProps {
  courses: Course[];
}

export const EvaluationMatrix: React.FC<EvaluationMatrixProps> = ({ courses }) => {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || 'projectmanagement');

  const activeCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  return (
    <div className="space-y-8 pb-12">
      {/* Intro Header */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400">
            <TableProperties className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Officiële Evaluatiematrix & Gewichten (Toledo UCLL)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Gedetailleerd overzicht van alle permanente evaluaties (PE), eindexamens, locaties en slagingsvoorwaarden.
            </p>
          </div>
        </div>

        {/* Course Tabs */}
        <div className="flex gap-2 overflow-x-auto pt-4 border-t border-slate-100 dark:border-slate-800 mt-4">
          {courses.map((course) => {
            const isSelected = course.id === activeCourse.id;
            return (
              <button
                key={course.id}
                onClick={() => setSelectedCourseId(course.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? `${course.color.badge} ring-1 ring-zinc-900/20 dark:ring-zinc-100/20 shadow-xs`
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: course.color.hex }}
                />
                <span>{course.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Course Evaluation Detail */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {/* Course Banner */}
        <div className={`p-6 border-b border-slate-100 dark:border-slate-800 ${activeCourse.color.bg}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Opleidingsonderdeel: {activeCourse.code}
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                {activeCourse.name}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
                {activeCourse.description}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-xl text-xs font-extrabold bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700">
                {activeCourse.evaluationScheme.length} Evaluatie-activiteiten
              </span>
            </div>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 uppercase tracking-wider font-bold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3.5">Activiteit</th>
                <th className="px-4 py-3.5">Type & Vorm</th>
                <th className="px-4 py-3.5">Gewicht / Ponderatie</th>
                <th className="px-4 py-3.5">Timing & Briefing</th>
                <th className="px-4 py-3.5">Locatie</th>
                <th className="px-4 py-3.5">Hulpmiddelen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {activeCourse.evaluationScheme.map((item, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition"
                >
                  <td className="px-4 py-4 font-bold text-slate-900 dark:text-white">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100" />
                      <span>{item.activity}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-slate-600 dark:text-slate-300">
                    {item.type}
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-block px-2.5 py-1 rounded-lg font-extrabold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-800">
                      {item.weight}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-600 dark:text-slate-300">
                    {item.timing}
                  </td>
                  <td className="px-4 py-4 text-slate-600 dark:text-slate-300">
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-medium">
                      {item.location}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-500 dark:text-slate-400">
                    {item.aids}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Special Course Notes */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
          <div>
            {activeCourse.id === 'projectmanagement' && (
              <p>
                <strong>Belangrijke regel Proefexamen:</strong> Het proefexamen in Lesweek 7 telt enkel mee voor 20% indien dit een <em>positief effect</em> heeft op je eindcijfer. Scoor je op het proefexamen lager dan op je eindexamen, dan telt je eindexamen in januari automatisch voor 100%!
              </p>
            )}
            {activeCourse.id === 'officetools' && (
              <p>
                <strong>Regels Office Tools:</strong> De klaviertoets kan tot 3 maal afgelegd worden (LW3, LW9, LW11). De bedrijfsbrochure Word (15/100) wordt in 2 delen ingeleverd (Deel 1 op 22/11 en Deel 2 op 18/12). Het praktijkexamen in januari telt voor 70/100 op campus met eigen computer.
              </p>
            )}
            {activeCourse.id === 'nederlands' && (
              <p>
                <strong>Opbouw Nederlands:</strong> Permanente evaluaties (Kennistoets presenteren 5 pt, Presentaties 5 pt, Grammatica 10 pt, Spelling 5 pt, Schrijfvaardigheid 20 pt) vormen samen 45% + het eindexamen in januari vormt 45 pt.
              </p>
            )}
            {activeCourse.id === 'francais' && (
              <p>
                <strong>Pondération Français A2:</strong> Test oral téléphone (10%) + Dico de base 1 (10%) + Dico de base 2 (10%) + Test grammaire (20%) + Examen oral final en janvier (50%).
              </p>
            )}
            {activeCourse.id === 'bedrijfsmanagement' && (
              <p>
                <strong>Bedrijfsmanagement & Juridische aspecten:</strong> Bevat geen tussentijdse permanente evaluatie met punten; het schriftelijk eindexamen in januari omvat theorie en juridische casussen voor 100%.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
