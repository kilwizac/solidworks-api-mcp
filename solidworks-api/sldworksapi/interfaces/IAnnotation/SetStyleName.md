---
type: method
interface: IAnnotation
member: SetStyleName
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
---

# IAnnotation.SetStyleName

Sets the style for this annotation.

## Signature

```csharp
System.Boolean SetStyleName(System.String StyleName)
```

## Parameters

- `StyleName` (System.String): Name of the style

## Return Value

True if the style is set, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IAnnotation.AddOrUpdateStyle`
- `IAnnotation.ApplyDefaultStyleAttributes`
- `IAnnotation.DeleteStyle`
- `IAnnotation.GetStyleName`
- `IAnnotation.LoadStyle`
- `IAnnotation.SaveStyle`
