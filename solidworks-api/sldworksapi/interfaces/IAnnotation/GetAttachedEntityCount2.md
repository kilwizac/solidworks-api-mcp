---
type: method
interface: IAnnotation
member: GetAttachedEntityCount2
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [dimensions]
---

# IAnnotation.GetAttachedEntityCount2

Obsolete. Superseded by IAnnotation::GetAtatchedEntityCount3.

## Signature

```csharp
System.Int32 GetAttachedEntityCount2()
```

## Return Value

Number of entities to which this annotation is attached

## Remarks

This method supports all annotation types. See IAnnotation::GetType to determine the type of annotation.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12

## See Also

- `IAnnotation.GetAttachedEntities2`
- `IAnnotation.GetAttachedEntityTypes`
- `IAnnotation.GetNext3`
- `IAnnotation.GetType`
- `IAnnotation.ISetAttachedEntities`
- `IAnnotation.IGetAttachedEntityTypes`
- `IAnnotation.SetAttachedEntities`
