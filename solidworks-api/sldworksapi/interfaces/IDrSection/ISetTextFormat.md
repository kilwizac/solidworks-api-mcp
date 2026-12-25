---
type: method
interface: IDrSection
member: ISetTextFormat
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings]
---

# IDrSection.ISetTextFormat

Sets the text format for the text for this section line.

## Signature

```csharp
System.Boolean ISetTextFormat(System.Boolean UseDoc, TextFormat TextFormat)
```

## Parameters

- `UseDoc` (System.Boolean): True if set to use the appropriate document default setting, false if it is not (see Remarks)
- `TextFormat` (TextFormat): Pointer to the ITextFormat object for this section line text

## Return Value

True if text format is successfully set, false if not

## Remarks

If UseDoc is True, then use the appropriate document default setting. SOLIDWORKS will also ignore TextFormat, which you should set to NULL.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDrSection.SetTextFormat`
- `IDrSection.IGetTextFormat`
- `IDrSection.GetTextFormat`
