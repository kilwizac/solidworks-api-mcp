---
type: property
interface: ISimulationMotorFeatureData
member: RelativeComponent
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulationMotorFeatureData.RelativeComponent

Gets or sets a part in the assembly to which to reference motion when setting motion relative to another part in this motor feature.

## Signature

```csharp
Component2 RelativeComponent {get; set;}
```

## Return Value

Relative component

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Linear Motor Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Linear_Motor_Feature_Example_VB.htm)

## See Also

- `ISimulationMotorFeatureData.Location`
- `ISimulationMotorFeatureData.LoadReferences`
