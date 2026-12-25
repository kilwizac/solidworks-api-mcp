---
type: interface
interface: ISafeArrayUtility
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility

Access the ISafeArrayUtility interface, which can:
- get an unpacked array of native SOLIDWORKS Dispatch-based objects of the same data type and return a packed Variant SafeArray to use in methods that requires passing a packed Variant SafeArray.
- get a packed Variant SafeArray and return an unpacked array of native SOLIDWORKS Dispatch-based objects of the same data type.
- get a Variant SafeArray and return the number of SafeArray objects in the Variant SafeArray and their data type.
- get and put a value in a Variant SafeArray of the same data type.

## Remarks

The ISafeArrayUtility interface replaces the SOLIDWORKS SafeArray template class, which you might have used in earlier versions of SOLIDWORKS to instantiate SafeArrays for methods requiring Variant arrays in your C++ projects.

This ISafeArrayUtility interface's methods are only compatible with raw pointers and BSTRs; this interface's methods are not compatible with smart pointers (i.e., reference counted) or the Active Template Library (ATL) class CComBSTR. For example:

IDispatch* pDisp1; //This works

IDispatchPtr pDisp2 //This does not work

CComPtr<IDispatch> pDisp3 //This does not work

BSTR fileName1 //This works

CComBSTR fileName2 //This does not work

## Availability

Listed as new in SOLIDWORKS 2015 SP0 by the release notes.

## Examples

- [Get Names of Configurations Using Variant (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/ConfigurationTraversalCPP.htm)
- [Get Object's Persistent Reference ID (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Object_s_Persistent_Reference_ID_Example_CPlusPlus_COM.htm)
- [Get Spline Points (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline_Points_Example_CPlusPlus_COM.htm)
- [Get Scale Factor of Each Model View (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_CPlusPlus_COM.htm)

## Accessors

- `ISldWorks.GetSafeArrayUtility`
