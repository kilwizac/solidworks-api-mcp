---
type: method
interface: IDesignTable
member: SetEntryText
returns: void
docset: sldworksapi
deprecated: false
since_version: 2000 SP1
categories: [documents]
---

# IDesignTable.SetEntryText

Sets the text value of the specified entry.

## Signature

```csharp
void SetEntryText(System.Int32 Row, System.Int32 Col, System.String TextIn)
```

## Parameters

- `Row` (System.Int32): Row number
- `Col` (System.Int32): Column number
- `TextIn` (System.String): Text value for entry

## Availability

SOLIDWORKS 2000 SP01, Revision Number 8.1

## See Also

- `IDesignTable.SetEntryValue`
- `IDesignTable.GetEntryText`
- `IDesignTable.GetEntryValue`
