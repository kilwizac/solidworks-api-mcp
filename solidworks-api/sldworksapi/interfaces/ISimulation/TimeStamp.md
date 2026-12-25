---
type: property
interface: ISimulation
member: TimeStamp
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [documents]
readonly: true
---

# ISimulation.TimeStamp

Obsolete. Not superseded.

## Signature

```csharp
System.Int32 TimeStamp {get;}
```

## Return Value

Time stamp for this Physical Simulation (see Remarks)

## Remarks

| If a... | Then... |
|---|---|
| New Physical Simulation is calculated | The time stamp (return value) changes |
| Physical Simulation does not exist or it was deleted | 0 is returned |
| Physical Simulation was created using SOLIDWORKS 2005 or earlier | -1 is returned |

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
