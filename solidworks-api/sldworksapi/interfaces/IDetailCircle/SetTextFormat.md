---
type: method
interface: IDetailCircle
member: SetTextFormat
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [drawings]
---

# IDetailCircle.SetTextFormat

Sets the text format for this detail circle.

## Signature

```csharp
System.Boolean SetTextFormat(System.Boolean UseDoc, TextFormat TextFormat)
```

## Parameters

- `UseDoc` (System.Boolean):

  True to use the local document text format, false to use the text format specified by
  TextFormat
- `TextFormat` (TextFormat): Text format to use if UseDoc is false

## Return Value

True if the format was set successfully, false if it was not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IDetailCircle.GetTextFormat`
- `IDetailCircle.GetUseDocTextFormat`
