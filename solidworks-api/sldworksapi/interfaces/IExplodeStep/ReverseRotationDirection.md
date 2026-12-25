---
type: property
interface: IExplodeStep
member: ReverseRotationDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
readonly: false
---

# IExplodeStep.ReverseRotationDirection

Gets or sets whether to reverse the direction of rotation of components in this regular explode step.

## Signature

```csharp
System.Boolean ReverseRotationDirection {get; set;}
```

## Return Value

True to reverse the direction of rotation of components, false to not

## Remarks

This property is valid only if IExplodeStep::ExplodeStepType is set to swAssemblyExplodeStepType_e.swAssemblyExplodeStepType_Translate.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IExplodeStep](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IExplodeStep.html)
