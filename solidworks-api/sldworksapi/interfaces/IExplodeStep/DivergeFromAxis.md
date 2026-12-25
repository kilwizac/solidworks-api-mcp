---
type: property
interface: IExplodeStep
member: DivergeFromAxis
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
readonly: false
---

# IExplodeStep.DivergeFromAxis

Gets or sets whether to move components at an angle from the explode direction of this radial explode step.

## Signature

```csharp
System.Boolean DivergeFromAxis {get; set;}
```

## Return Value

True to move components at an angle from the explode direction, false to not (see Remarks)

## Remarks

This property is valid only if IExplodeStep::ExplodeStepType is set to swAssemblyExplodeStepType_e.swAssemblyExplodeStepType_Radial.

If you set this property to false, then IExplodeStep::DivergeDirection is automatically set to nothing or null.

If you want to set this property to true, then you must first set IExplodeStep::DivergeDirection to a valid diverge direction entity.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IExplodeStep](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IExplodeStep.html)
