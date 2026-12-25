---
type: method
interface: IComponent2
member: Select3
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [assemblies, selections]
---

# IComponent2.Select3

Obsolete. Superseded by IComponent2::Select4.

## Signature

```csharp
System.Boolean Select3(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True appends the selection to the selection list, false replaces the selection list
- `Data` (SelectData): Pointer to the ISelectData object

## Return Value

True if the component is selected, false if not

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
