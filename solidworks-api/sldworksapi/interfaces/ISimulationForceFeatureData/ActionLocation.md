---
type: property
interface: ISimulationForceFeatureData
member: ActionLocation
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulationForceFeatureData.ActionLocation

Gets or sets the location at which to apply the force for an action-only force.

## Signature

```csharp
System.Object ActionLocation {get; set;}
```

## Return Value

Vertex, circular edge, or linear edge to define the points at which the moment is applied

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Force Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Force_Feature_Example_VB.htm)

## See Also

- `ISimulationForceFeatureData.ActionDirection`
- `ISimulationForceFeatureData.ActionType`
- `ISimulationForceFeatureData.ReactionLocation`
