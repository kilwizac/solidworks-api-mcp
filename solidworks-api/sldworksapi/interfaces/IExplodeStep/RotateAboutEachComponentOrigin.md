---
type: property
interface: IExplodeStep
member: RotateAboutEachComponentOrigin
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
readonly: false
---

# IExplodeStep.RotateAboutEachComponentOrigin

Gets or sets whether components rotate about their origins in this regular explode step.

## Signature

```csharp
System.Boolean RotateAboutEachComponentOrigin {get; set;}
```

## Return Value

True if components rotate about their origins, false if not

## Remarks

If IExplodeStep::AutoSpaceComponentsOnDrag is set to true, then this property is automatically false.

This property is valid only if IExplodeStep::ExplodeStepType is set to swAssemblyExplodeStepType_e.swAssemblyExplodeStepType_Translate.

If this property is set to true, then the rotation axis is automatically populated.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IExplodeStep](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IExplodeStep.html)
