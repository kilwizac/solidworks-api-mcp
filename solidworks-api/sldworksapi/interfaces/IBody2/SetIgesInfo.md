---
type: method
interface: IBody2
member: SetIgesInfo
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# IBody2.SetIgesInfo

Sends IGES-specific data to the geometric modeler.

## Signature

```csharp
void SetIgesInfo(System.String SystemName, System.Double Granularity, System.Boolean AttemptKnitting)
```

## Parameters

- `SystemName` (System.String): Name of the system as defined in swIGESPreferredSystem_e
- `Granularity` (System.Double): Level of granularity
- `AttemptKnitting` (System.Boolean): True knits the objects, false does not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0
