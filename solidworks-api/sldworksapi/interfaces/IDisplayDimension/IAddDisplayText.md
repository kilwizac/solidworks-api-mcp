---
type: method
interface: IDisplayDimension
member: IAddDisplayText
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [dimensions]
---

# IDisplayDimension.IAddDisplayText

Overrides the display text for this display dimension.

## Signature

```csharp
System.Boolean IAddDisplayText(System.String Text, ref System.Double Position, TextFormat Format, System.Int32 Attachment, System.Double WidthFactor)
```

## Parameters

- `Text` (System.String): Text to display
- `Position` (System.Double): Location of the text; pointer to an array of 3 doubles
- `Format` (TextFormat): Pointer to ITextFormat object
- `Attachment` (System.Int32): Justification of the text as defined in swTextJustification_e
- `WidthFactor` (System.Double): Horizontal scale factor of the text

## Return Value

True if successful, false if not

## Remarks

The new graphics displayed by this method are temporary. When the user changes the dimension, this display dimension reverts back to the SOLIDWORKS standard.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IDisplayDimension.AddDisplayText`
