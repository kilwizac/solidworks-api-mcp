---
type: method
interface: IModeler
member: ICheckInterferenceCount2
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [documents]
---

# IModeler.ICheckInterferenceCount2

Obsolete. Superseded by IModeler::ICheckInterferenceCount3.

## Signature

```csharp
System.Boolean ICheckInterferenceCount2(Body2 Body1, Body2 Body2, System.Boolean CoincidentInterference, out System.Int32 Body1InterferedFaceCount, out System.Int32 Body2InterferedFaceCount, out System.Int32 IntersectedBodyCount)
```

## Parameters

- `Body1` (Body2): First body to check for interference
- `Body2` (Body2): Second body to check for interference
- `CoincidentInterference` (System.Boolean): True to check for coincident interference, false to not
- `Body1InterferedFaceCount` (System.Int32): Number of faces that are interfering that belong to the body passed in the first parameter of this method
- `Body2InterferedFaceCount` (System.Int32): Number of faces that are interfering that belong to the body passed in the second parameter of this method
- `IntersectedBodyCount` (System.Int32): Number of intersection bodies produced from this intersection

## Return Value

True if successful, false if not

## Remarks

Call IModeler::ICheckInterference2 after calling this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModeler.CheckInterference`
- `IAssemblyDoc.ToolsCheckInterference2`
- `IAssemblyDoc.IToolsCheckInterference3`
