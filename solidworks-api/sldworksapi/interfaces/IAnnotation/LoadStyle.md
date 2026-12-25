---
type: method
interface: IAnnotation
member: LoadStyle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
---

# IAnnotation.LoadStyle

Loads the specified style.

## Signature

```csharp
System.Boolean LoadStyle(System.String PathName)
```

## Parameters

- `PathName` (System.String): Path and filename of the style to load

## Return Value

Ture if the style is loaded, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IAnnotation.AddOrUpdateStyle`
- `IAnnotation.ApplyDefaultStyleAttributes`
- `IAnnotation.DeleteStyle`
- `IAnnotation.GetStyleName`
- `IAnnotation.SaveStyle`
- `IAnnotation.SetStyleName`
