---
type: method
interface: IAnnotation
member: GetAttachedEntityCount3
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [dimensions]
---

# IAnnotation.GetAttachedEntityCount3

Gets the number of entities to which this annotation is attached.

## Signature

```csharp
System.Int32 GetAttachedEntityCount3()
```

## Return Value

Number of entities to which this annotation is attached

## Remarks

This method supports all annotation types. See IAnnotation::GetType to determine the type of annotation.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IAnnotation.GetAttachedEntities3`
- `IAnnotation.GetAttachedEntityTypes`
- `IAnnotation.GetNext3`
- `IAnnotation.GetType`
- `IAnnotation.IGetAttachedEntityTypes`
- `IAnnotation.ISetAttachedEntities`
- `IAnnotation.SetAttachedEntities`
