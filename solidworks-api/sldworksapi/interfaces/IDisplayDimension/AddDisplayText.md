---
type: method
interface: IDisplayDimension
member: AddDisplayText
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [dimensions]
---

# IDisplayDimension.AddDisplayText

Overrides the display text.

## Signature

```csharp
System.Boolean AddDisplayText(System.String Text, System.Object Position, System.Object Format, System.Int32 Attachment, System.Double WidthFactor)
```

## Parameters

- `Text` (System.String): Text to display
- `Position` (System.Object): Location of the text; array of 3 doubles
- `Format` (System.Object): Object for the text format
- `Attachment` (System.Int32): Justification of the text as defined in swTextJustification_e
- `WidthFactor` (System.Double): Horizontal scale factor of the text

## Return Value

True if successful, false if not

## Remarks

The new graphics displayed by this method are temporary. When the user changes the dimension, this display dimension reverts back to the SOLIDWORKS standard.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Replace Dimension with Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Dimension_with_Text_Example_VB.htm)

## See Also

- `IDisplayDimension.IAddDisplayText`
- `IDisplayDimension.HorizontalJustification`
- `IDisplayDimension.VerticalJustification`
