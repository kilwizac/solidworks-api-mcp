---
type: property
interface: ISimulationForceFeatureData
member: ReferenceComponent
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulationForceFeatureData.ReferenceComponent

Gets or sets the component to serve as a reference frame for the force.

## Signature

```csharp
Component2 ReferenceComponent {get; set;}
```

## Return Value

Component to serve as a reference frame

## Remarks

Specifying a component to serve as a reference frame is optional. If a component is not specified, then the reference frame is the global ground.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Force Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Force_Feature_Example_VB.htm)
