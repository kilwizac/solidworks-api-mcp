---
type: method
interface: ITableAnnotation
member: SetTextFormat
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.SetTextFormat

Sets the text format for this table.

## Signature

```csharp
System.Boolean SetTextFormat(System.Boolean UseDoc, TextFormat TextFormat)
```

## Parameters

- `UseDoc` (System.Boolean): True to use the document setting, false to not
- `TextFormat` (TextFormat): ITextFormat object

## Return Value

True if the text format is set successfully, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.GetTextFormat`
- `ITableAnnotation.GetUseDocTextFormat`
- `ITableAnnotation.Text`
- `ITableAnnotation.TextHorizontalJustification`
- `ITableAnnotation.TextVerticalJustification`
