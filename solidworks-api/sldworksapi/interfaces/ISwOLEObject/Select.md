---
type: method
interface: ISwOLEObject
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents, selections]
---

# ISwOLEObject.Select

Selects an OLE object.

## Signature

```csharp
System.Boolean Select(System.Boolean Append)
```

## Parameters

- `Append` (System.Boolean): True appends the OLE object to the selection list, false replaces the selection list with this OLE object

## Return Value

True if the OLE object is selected, false if it is not

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
