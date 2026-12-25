---
type: property
interface: IAssemblyDoc
member: EnablePresentation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [assemblies, core, ui]
readonly: false
---

# IAssemblyDoc.EnablePresentation

Gets or sets whether the assembly is in presentation mode.

## Signature

```csharp
System.Boolean EnablePresentation {get; set;}
```

## Return Value

True enables presentation mode, false disables it

## Remarks

Call this property before calling IComponent2::PresentationTransform because presentation transforms are effective only in this mode. This property prohibits reconfiguring the FeatureManager design tree when SOLIDWORKS is using the presentation transforms. This property also prohibits selections in the model view.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IComponent2.GetTotalTransform`
- `IComponent2.RemovePresentationTransform`
- `IComponent2.Transform2`
