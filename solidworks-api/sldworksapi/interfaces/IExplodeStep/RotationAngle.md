---
type: property
interface: IExplodeStep
member: RotationAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
readonly: false
---

# IExplodeStep.RotationAngle

Gets or sets the angle of component rotation in this regular or radial explode step.

## Signature

```csharp
System.Double RotationAngle {get; set;}
```

## Return Value

Angle in radians of component rotation

## Remarks

If IExplodeStep::AutoSpaceComponentsOnDrag is set to true, then this property is automatically 0.0.

If IExplodeStep::ExplodeStepType is set to swAssemblyExplodeStepType_e:
- swAssemblyExplodeStepType_Radial, then this property sets the degree of rotation of components about their origins.
- swAssemblyExplodeStepType_Translate, then this property sets the degree of rotation of components about the rotation axis.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IExplodeStep](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IExplodeStep.html)
