---
type: method
interface: IAnnotation
member: ConvertToMultiJog
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [dimensions]
---

# IAnnotation.ConvertToMultiJog

Converts a note with a leader to a note with a multi-jog leader.

## Signature

```csharp
System.Boolean ConvertToMultiJog(System.Int32 LeaderNumber, System.Int32 NumberOfPoints, System.Object PointsData)
```

## Parameters

- `LeaderNumber` (System.Int32): Number of the leader to convert in the 0-based list of leaders
- `NumberOfPoints` (System.Int32): Number of jog points
- `PointsData` (System.Object): Array of doubles, whose size is 3*NumberOfPoints, that specify the points where to locate the jogs; the points are in sheet space

## Return Value

True if the leader is converted to a multi-jog leader, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15

## Examples

- [Example on the help page of IAnnotation.ConvertToMultiJog](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~ConvertToMultiJog.html)
