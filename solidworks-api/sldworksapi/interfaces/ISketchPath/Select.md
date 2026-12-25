---
type: method
interface: ISketchPath
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [selections, sketches]
---

# ISketchPath.Select

Selects a sketch path.

## Signature

```csharp
System.Boolean Select(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True appends the entity to the selection list, false replaces the selection list with this entity
- `Data` (SelectData): SelectData object

## Return Value

True if the selection is successful, false if not

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4

## Examples

See the ISketchPath examples.
