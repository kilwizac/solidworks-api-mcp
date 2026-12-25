---
type: property
interface: IBody2
member: DisableDisplay
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents, geometry]
readonly: false
---

# IBody2.DisableDisplay

Gets or sets whether to hide or show this body.

## Signature

```csharp
System.Boolean DisableDisplay {get; set;}
```

## Return Value

True to hide the body; false to show the body

NOTE: If true, then the body is hidden but remains selectable.

## See Also

- `IBody2.HideBody`
- `IModelDoc2.HideShowBodies`
- `IModelDoc2.HideSolidBody`
- `IFeatureManager.ShowBodies`
