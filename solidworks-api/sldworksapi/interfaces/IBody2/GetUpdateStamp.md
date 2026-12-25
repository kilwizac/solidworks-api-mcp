---
type: method
interface: IBody2
member: GetUpdateStamp
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IBody2.GetUpdateStamp

Gets the update stamp for the body as of the last rebuild.

## Signature

```csharp
System.Int32 GetUpdateStamp()
```

## Return Value

Update stamp

## Remarks

The update stamp is not changed if the features contributing to the body geometry have not been rebuilt.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
