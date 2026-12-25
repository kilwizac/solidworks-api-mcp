---
type: method
interface: IComponent2
member: RemovePresentationTransform
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [assemblies]
---

# IComponent2.RemovePresentationTransform

Removes the presentation transform from this component.

## Signature

```csharp
void RemovePresentationTransform()
```

## Remarks

Set IAssemblyDoc::EnablePresentation to false after a user is finished with presentation transforms and has called IComponent2::RemovePresentationTransform, which removes any transform applied by IComponent::PresentationTransform.

After calling IComponent2::RemovePresentationTransfrom, the component is next drawn in a position consistent with its underlying geometry (IComponent2::Transform2).

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Use Presentation Transforms to Move Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_Presentation_Transforms_to_Move_Component_Example_VB.htm)

## See Also

- `IAssemblyDoc.EnablePresentation`
- `IComponent2.GetTotalTransform`
- `IComponent2.PresentationTransform`
- `IComponent2.Transform2`
