---
type: method
interface: IMateEntity2
member: GetEntityParamsSize
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
---

# IMateEntity2.GetEntityParamsSize

Gets the number of parameters for this mate entity.

## Signature

```csharp
System.Int32 GetEntityParamsSize()
```

## Return Value

Number of parameters for this mate entity

## Remarks

Call this method before calling IMateEntity2::IGetEntityParams to determine the size of the array for that method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IMateEntity2.EntityParams`
