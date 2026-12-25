---
type: method
interface: IComponent2
member: FindAttribute
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IComponent2.FindAttribute

Finds an attribute on a component.

## Signature

```csharp
System.Object FindAttribute(System.Object AttributeDef, System.Int32 WhichOne)
```

## Parameters

- `AttributeDef` (System.Object): Attribute definition that you are looking for on this component
- `WhichOne` (System.Int32):

  Index number of the attribute that you want to return; there might be several attributes
  on this component

## Return Value

Pointer to the attribute

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IComponent2.IFindAttribute`
