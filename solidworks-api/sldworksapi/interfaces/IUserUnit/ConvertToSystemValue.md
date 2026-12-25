---
type: method
interface: IUserUnit
member: ConvertToSystemValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, ui]
---

# IUserUnit.ConvertToSystemValue

Converts a text string to a document unit value.

## Signature

```csharp
System.Boolean ConvertToSystemValue(System.String UnitText, out System.Double ComputedValue)
```

## Parameters

- `UnitText` (System.String): Value to convert
- `ComputedValue` (System.Double): Converted value in document units

## Return Value

True if successful, false if not

## Remarks

This takes the value directly from a textbox control and passes it in to convert to a double value.

This imitates the behavior of when working in the SOLIDWORKS Design user interface and passing a value like "10 / 2" into one of the values on a dialog box.

## Availability

SOLIDWORKS 2001 SP0 and later

## Examples

- [IUserUnit](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IUserUnit.html)

## See Also

- `IUserUnit.ConvertDoubleToSystemValue`
- `IUserUnit.ConvertToUserUnit`
