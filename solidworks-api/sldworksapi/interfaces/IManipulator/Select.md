---
type: method
interface: IManipulator
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents, selections]
---

# IManipulator.Select

Select a manipulator.

## Signature

```csharp
System.Boolean Select(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True appends the manipulator tot he selection list, false replaces the selection list with this manipulator
- `Data` (SelectData): ISelectData object

## Return Value

True if the manipulator is selected, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
