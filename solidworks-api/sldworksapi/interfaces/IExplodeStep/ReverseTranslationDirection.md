---
type: property
interface: IExplodeStep
member: ReverseTranslationDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
readonly: false
---

# IExplodeStep.ReverseTranslationDirection

Gets or sets whether to reverse the explode direction in this regular explode step.

## Signature

```csharp
System.Boolean ReverseTranslationDirection {get; set;}
```

## Return Value

True to reverse the explode direction, false to not

## Remarks

This property is valid only if IExplodeStep::ExplodeStepType is set to swAssemblyExplodeStepType_e.swAssemblyExplodeStepType_Translate.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IExplodeStep](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IExplodeStep.html)
