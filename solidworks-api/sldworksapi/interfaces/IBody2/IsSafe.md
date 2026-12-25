---
type: property
interface: IBody2
member: IsSafe
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents, geometry]
readonly: true
---

# IBody2.IsSafe

Not implemented.

## Signature

```csharp
System.Boolean IsSafe {get;}
```

## Return Value

True if the IBody2 object survived the rebuild, false if not

NOTE: This property is not implemented; thus, it will always return false.

## Remarks

This property is read-only and does not persist from session to session.

To make a body safe, use IBody2::GetSafeBody.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
