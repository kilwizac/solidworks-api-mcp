---
type: property
interface: ISimulationMotorFeatureData
member: Location
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulationMotorFeatureData.Location

Select a face, vertex, or edge on the assembly for the reference origin when setting motion relative to another part.

## Signature

```csharp
System.Object Location {get; set;}
```

## Return Value

Face, vertex, or edge

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Linear Motor Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Linear_Motor_Feature_Example_VB.htm)

## See Also

- `ISimulationMotorFeatureData.RelativeComponent`
- `ISimulationMotorFeatureData.LoadReferences`
