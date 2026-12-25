---
type: method
interface: IAnnotation
member: DeSelect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [dimensions, selections]
---

# IAnnotation.DeSelect

Deselects this annotation.

## Signature

```csharp
System.Boolean DeSelect()
```

## Return Value

True if the feature object was successfully deselected, false otherwise

## Remarks

Use IModelDoc2::DeSelectByID instead of using this method. This method does not work
well when a PropertyManager page is open or a command is running. IModelDoc2::DeSelectByID
handles selection correctly whether or not a command is running.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0
