---
type: method
interface: IAnnotation
member: SaveStyle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions, file-io]
---

# IAnnotation.SaveStyle

Saves the specified style.

## Signature

```csharp
System.Boolean SaveStyle(System.String StyleName, System.String PathName)
```

## Parameters

- `StyleName` (System.String): Name of the style
- `PathName` (System.String): Path and filename to which to save the style

## Remarks

See SOLIDWORKS Help for the filename extensions to use for styles.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IAnnotation.AddOrUpdateStyle`
- `IAnnotation.ApplyDefaultStyleAttributes`
- `IAnnotation.DeleteStyle`
- `IAnnotation.GetStyleName`
- `IAnnotation.LoadStyle`
- `IAnnotation.SetStyleName`
