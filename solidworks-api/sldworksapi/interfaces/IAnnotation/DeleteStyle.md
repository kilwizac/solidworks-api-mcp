---
type: method
interface: IAnnotation
member: DeleteStyle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
---

# IAnnotation.DeleteStyle

Deletes the specified style.

## Signature

```csharp
System.Boolean DeleteStyle(System.String StyleName)
```

## Parameters

- `StyleName` (System.String): Name of the style to delete

## Return Value

True if the operation succeeds, false if it fails

## Remarks

The current styleis set to <NONE>. Dimensions and annotations retain the properties previously applied by the style unless the items are reset to the document default.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IAnnotation.AddOrUpdateStyle`
- `IAnnotation.ApplyDefaultStyleAttributes`
- `IAnnotation.GetStyleName`
- `IAnnotation.LoadStyle`
- `IAnnotation.SaveStyle`
- `IAnnotation.SetStyleName`
