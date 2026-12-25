---
type: method
interface: IComponent2
member: DeSelect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies, selections]
---

# IComponent2.DeSelect

Deselects this component.

## Signature

```csharp
System.Boolean DeSelect()
```

## Return Value

True if the component was successfully deselected, false if not

## Remarks

Use IModelDoc2::DeSelectByID instead of this method. This method does not work well when a PropertyManager page is open or a command is running. IModelDoc2::DeSelectByID handles selection correctly whether or not a command is running.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IComponent2.Select3`
