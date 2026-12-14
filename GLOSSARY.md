# Event Discovery

The part of the Timeleft app where a user browses, searches and opens events before they book.

## Language

**Event**:
A scheduled social activity that a user can book a seat at.
_Avoid_: meetup, dinner (a dinner is one Event type)

**Event type**:
The kind of activity of an Event: dinner, drink, run, brunch, or Other when the Feed gives none.
_Avoid_: category, kind

**Zone**:
A named area inside a City where an Event takes place.
_Avoid_: district, neighbourhood, location

**City**:
The city a Zone belongs to. Each City is in one Country.

**Event time**:
The date and time of an Event on a wall clock in its City. It has no time zone: the app compares it with the wall clock of the device.
_Avoid_: local time (it can also mean the time on the user's device)

**Status**:
The lifecycle state of an Event: upcoming, live, past or cancelled. The server reports it, but an upcoming Event whose Event time has passed is past.
_Avoid_: state

**Capacity**:
The number of seats an Event has.

**Booked**:
The number of seats already taken at an Event.

**Availability**:
The seats still free at an Event: Capacity minus Booked. It is unknown when the Feed lacks either number.
_Avoid_: popularity, spots, space

**Full**:
An Event with no Availability left.
_Avoid_: sold out

**Summary**:
The total number of Events and the number of Events per Status.
_Avoid_: stats, counters

**Feed**:
The complete list of Events that the server returns in one response.
_Avoid_: API data, payload

**Incomplete Event**:
An Event whose Feed record lacks an Event time, a Zone, a City or seat numbers. It stays visible: the app shows what the Feed gives and a placeholder for the rest.
_Avoid_: broken record, invalid event
