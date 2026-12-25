---
type: method
interface: IBody2
member: IsSheetMetal
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IBody2.IsSheetMetal

Gets whether this body was created by a sheet metal feature.

## Signature

```csharp
System.Boolean IsSheetMetal()
```

## Return Value

True if this body was created by a sheet metal feature, false if not

## Remarks

This method returns false for sheet metal bodies that are obtained from lightweight components using IComponent2::GetBodies3.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
