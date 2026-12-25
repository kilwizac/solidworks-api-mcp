---
type: method
interface: IAnnotation
member: AddOrUpdateStyle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
---

# IAnnotation.AddOrUpdateStyle

Adds or updates the annotation linked to the specified style.

## Signature

```csharp
System.Boolean AddOrUpdateStyle(System.String StyleName, System.Boolean BreakLinks)
```

## Parameters

- `StyleName` (System.String): Name of the style to add or update
- `BreakLinks` (System.Boolean): True to break all links to this style, false to not

## Return Value

Ture if the operation succeeds, false if it fails

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IAnnotation.ApplyDefaultStyleAttributes`
- `IAnnotation.DeleteStyle`
- `IAnnotation.GetStyleName`
- `IAnnotation.LoadStyle`
- `IAnnotation.SaveStyle`
- `IAnnotation.SetStyleName`
