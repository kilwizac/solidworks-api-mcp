---
type: method
interface: ISwColorContour1
member: Color
returns: System.Int32
docset: swpublished
deprecated: false
since_version: 2010 SP5
categories: [documents]
---

# ISwColorContour1.Color

Gets the color for the specified location on the model.

## Signature

```csharp
System.Int32 Color(System.Double Value)
```

## Parameters

- `Value` (System.Double): Value that is associated with a location on the model (see Remarks)

## Return Value

COLORREF value corresponding to the specified Value

## Remarks

When you implement this method, you can return different colors for different locations of the model.

## Availability

SOLIDWORKS 2010 SP05, Revision Number 18.5 and SOLIDWORKS 2011 SP01, Revision Number 19.1

## Examples

- [Custom Colorize a Model Example (C#)](https://help.solidworks.com/2026/english/api/swpublishedapi/Custom_Colorize_a_Model_Example_CSharp.htm)
- [Custom Colorize a Model Example (VB.NET)](https://help.solidworks.com/2026/english/api/swpublishedapi/Custom_Colorize_a_Model_Example_VBNET.htm)

## See Also

- `ISwColorContour1.Value`
