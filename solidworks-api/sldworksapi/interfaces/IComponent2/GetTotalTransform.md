---
type: method
interface: IComponent2
member: GetTotalTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [assemblies]
---

# IComponent2.GetTotalTransform

Combines the original transform of this component with the presentation transform of this component.

## Signature

```csharp
MathTransform GetTotalTransform(System.Boolean IncludePresentationXform)
```

## Parameters

- `IncludePresentationXform` (System.Boolean): True to combine the transforms, false to not

## Return Value

Pointer to the IMathTransform object

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IAssemblyDoc.EnablePresentation`
- `IComponent2.PresentationTransform`
- `IComponent2.RemovePresentationTransform`
- `IComponent2.SetTransformAndSolve2`
- `IComponent2.Transform2`
- `IComponent2.GetSpecificTransform`
