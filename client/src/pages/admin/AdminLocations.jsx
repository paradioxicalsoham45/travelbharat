import { useEffect, useState } from "react";
import api from "../../api/client";
import useDocumentTitle from "../../hooks/useDocumentTitle";

const REGIONS = ["North", "North East", "East", "Central", "West", "South"];

export default function AdminLocations() {
  useDocumentTitle("Admin: States & Cities");
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [msg, setMsg] = useState("");
  const [reload, setReload] = useState(0);
  const [stateForm, setStateForm] = useState({
    name: "",
    type: "State",
    region: "North",
    description: "",
  });
  const [cityForm, setCityForm] = useState({ state: "", name: "" });

  useEffect(() => {
    Promise.all([api.get("/states"), api.get("/cities")]).then(([s, c]) => {
      setStates(s.data);
      setCities(c.data);
    });
  }, [reload]);

  const run = async (action, okMessage, after) => {
    setMsg("");
    try {
      await action();
      setMsg(okMessage);
      after?.();
      setReload((r) => r + 1);
    } catch (err) {
      setMsg(err.response?.data?.message || "Something went wrong");
    }
  };

  const field = "border border-gray-300 rounded-md px-3 py-2 bg-white";

  return (
    <div className="space-y-8">
      {msg && (
        <p className="bg-orange-50 border border-orange-200 rounded p-3 text-sm">
          {msg}
        </p>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(
              () => api.post("/admin/states", stateForm),
              "State added",
              () =>
                setStateForm({
                  name: "",
                  type: "State",
                  region: "North",
                  description: "",
                }),
            );
          }}
          className="bg-white border border-gray-200 rounded-lg p-4 space-y-3"
        >
          <h2 className="font-semibold">Add state / UT</h2>
          <input
            required
            placeholder="Name"
            value={stateForm.name}
            onChange={(e) =>
              setStateForm({ ...stateForm, name: e.target.value })
            }
            className={`${field} w-full`}
          />
          <div className="flex gap-2">
            <select
              value={stateForm.type}
              onChange={(e) =>
                setStateForm({ ...stateForm, type: e.target.value })
              }
              className={`${field} flex-1`}
            >
              <option>State</option>
              <option>UT</option>
            </select>
            <select
              value={stateForm.region}
              onChange={(e) =>
                setStateForm({ ...stateForm, region: e.target.value })
              }
              className={`${field} flex-1`}
            >
              {REGIONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
          <textarea
            placeholder="Short description"
            rows="2"
            value={stateForm.description}
            onChange={(e) =>
              setStateForm({ ...stateForm, description: e.target.value })
            }
            className={`${field} w-full`}
          />
          <button className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700">
            Add state
          </button>
        </form>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(
              () => api.post("/admin/cities", cityForm),
              "City added",
              () => setCityForm({ ...cityForm, name: "" }),
            );
          }}
          className="bg-white border border-gray-200 rounded-lg p-4 space-y-3"
        >
          <h2 className="font-semibold">Add city</h2>
          <select
            required
            value={cityForm.state}
            onChange={(e) =>
              setCityForm({ ...cityForm, state: e.target.value })
            }
            className={`${field} w-full`}
          >
            <option value="">Select state</option>
            {states.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>
          <input
            required
            placeholder="City name"
            value={cityForm.name}
            onChange={(e) => setCityForm({ ...cityForm, name: e.target.value })}
            className={`${field} w-full`}
          />
          <button className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700">
            Add city
          </button>
        </form>
      </div>

      <div className="space-y-4">
        {states.map((s) => {
          const stateCities = cities.filter((c) => c.state?._id === s._id);
          return (
            <div
              key={s._id}
              className="bg-white border border-gray-200 rounded-lg p-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">
                  {s.name}{" "}
                  <span className="text-sm text-gray-500 font-normal">
                    · {s.region} · {s.placeCount} places
                  </span>
                </h3>
                <button
                  onClick={() =>
                    window.confirm(`Delete ${s.name}?`) &&
                    run(
                      () => api.delete(`/admin/states/${s._id}`),
                      "State deleted",
                    )
                  }
                  className="text-sm text-red-600 underline"
                >
                  Delete state
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {stateCities.length === 0 && (
                  <span className="text-sm text-gray-500">No cities yet</span>
                )}
                {stateCities.map((c) => (
                  <span
                    key={c._id}
                    className="text-sm bg-gray-100 rounded-full px-3 py-1"
                  >
                    {c.name}{" "}
                    <button
                      title="Delete city"
                      onClick={() =>
                        window.confirm(`Delete ${c.name}?`) &&
                        run(
                          () => api.delete(`/admin/cities/${c._id}`),
                          "City deleted",
                        )
                      }
                      className="text-red-600 ml-1"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
