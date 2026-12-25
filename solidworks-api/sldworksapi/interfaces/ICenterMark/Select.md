---
type: method
interface: ICenterMark
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions, selections]
---

# ICenterMark.Select

Selects the center mark.

## Signature

```csharp
System.Boolean Select(System.Boolean Append, System.Object Data)
```

## Parameters

- `Append` (System.Boolean): True appends the center mark to the selection list, false replaces the selection list with this center mark
- `Data` (System.Object): SelectData object

## Return Value

True if the center mark is selected, false if not

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0
