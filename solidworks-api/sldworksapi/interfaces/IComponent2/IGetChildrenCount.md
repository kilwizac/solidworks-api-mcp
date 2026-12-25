---
type: method
interface: IComponent2
member: IGetChildrenCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IComponent2.IGetChildrenCount

Gets the number of children components for this component.

## Signature

```csharp
System.Int32 IGetChildrenCount()
```

## Return Value

Number of children

## Remarks

This method returns a single-level count. The IComponent2::GetChildren and IComponent2::IGetChildren do not recurse sub-assemblies.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Show All Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Show_All_Components_Example_VB.htm)
