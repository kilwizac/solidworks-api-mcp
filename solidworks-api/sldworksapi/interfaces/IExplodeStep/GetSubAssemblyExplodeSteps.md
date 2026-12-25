---
type: method
interface: IExplodeStep
member: GetSubAssemblyExplodeSteps
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
---

# IExplodeStep.GetSubAssemblyExplodeSteps

Gets the explode steps of this subassembly explode step.

## Signature

```csharp
System.Object GetSubAssemblyExplodeSteps()
```

## Return Value

Array of IExplodeSteps in the subassembly explode view

## Remarks

A subassembly explode step is created when you click Reuse Subassembly Explode on the Explode PropertyManager. This method retrieves the nested explode steps of the subassembly.

This method is valid only if IExplodeStep::ExplodeStepType returns swAssemblyExplodeStepType_e.swAssemblyExplodeStepType_SubAssembly.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IExplodeStep](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IExplodeStep.html)
