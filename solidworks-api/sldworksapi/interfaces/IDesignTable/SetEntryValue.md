---
type: method
interface: IDesignTable
member: SetEntryValue
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IDesignTable.SetEntryValue

Sets the data type and value in the specified cell.

## Signature

```csharp
void SetEntryValue(System.Int32 Row, System.Int32 Col, System.Boolean IsText, System.String Retval)
```

## Parameters

- `Row` (System.Int32): Row number
- `Col` (System.Int32): Column number
- `IsText` (System.Boolean): True for text, false for general
- `Retval` (System.String): Value of the specific cell

## Remarks

This method lets you change the data type from text to general and from general to text and specify a value.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IDesignTable.GetEntryText`
- `IDesignTable.GetEntryValue`
- `IDesignTable.SetEntryText`
